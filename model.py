import torch 
import numpy as np
import matplotlib.pyplot as plt
import os
from torch.utils.data import DataLoader,Dataset
import torch.nn as nn
import torch.optim as optim
from torchvision.transforms import v2
from PIL import Image
import cv2 as cv
import torch.nn.functional as F
import random

class MyModel(nn.Module):
    def __init__(self):
        super().__init__()
        self.conv1 = nn.Conv2d(3,16,3,padding=1)
        self.conv2 = nn.Conv2d(16,32,3,padding=1)
        self.conv3 = nn.Conv2d(32,64,3,padding=1)
        self.pool = nn.MaxPool2d(2,2)
        self.pool_final = nn.AdaptiveAvgPool2d((1,1))
        self.fc1 = nn.Linear(64,128)
        self.fc2 = nn.Linear(128,2)

    def forward(self,x):
        x = self.pool(F.relu(self.conv1(x)))
        x = self.pool(F.relu(self.conv2(x)))
        x = self.pool(F.relu(self.conv3(x)))
        x = self.pool_final(x)
        x = torch.flatten(x,1)
        x = F.relu(self.fc1(x))
        x = self.fc2(x)
        return x
